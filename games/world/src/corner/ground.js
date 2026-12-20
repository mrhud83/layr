// The ground of the corner: photographed ground (Poly Haven scans) at true scale — wet tracked
// mud on the lanes, trodden dirt round the houses, thin grass in the gardens — blended by masks
// drawn from the map, with ruts, puddles that mirror the sky, and soft shade at wall feet and
// under trees.
import * as THREE from "three";

const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

export function loadTex(url, srgb, repeat = true) {
  return new Promise((ok, no) => new THREE.TextureLoader().load(url, (t) => {
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 8; ok(t);
  }, undefined, no));
}
export async function loadSet(base, name, withHeight = false) {
  const [c, n, a, h] = await Promise.all([
    loadTex(`${base}tex/${name}-c.webp`, true), loadTex(`${base}tex/${name}-n.webp`, false), loadTex(`${base}tex/${name}-a.webp`, false),
    null, // the height lives in the third channel of the AO/roughness picture
  ]);
  return { c, n, a, h };
}

// value noise for the masks
function vnoise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, s = (a, b) => hash(a * 157.1 + b * 311.7);
  const su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
  return (s(i, j) * (1 - su) + s(i + 1, j) * su) * (1 - sv) + (s(i, j + 1) * (1 - su) + s(i + 1, j + 1) * su) * sv;
}

/// The weather on the ground (main.js sets these): wet makes the worked ground darker and glossier
/// and lets the puddles spread; frost freezes them over.
export const groundWeather = { uWet: { value: 0 }, uFrost: { value: 0 } };

export async function buildGround({ base, R, hAt, lines, walls, trees, phone, flat, farLines = [], farR = 0, fronts = [] }) {
  const group = new THREE.Group(); group.name = "ground";
  const [grass, path, mud] = await Promise.all([loadSet(base, "grass"), loadSet(base, "path"), loadSet(base, "wetmud")]);

  // ---- A: distance to the nearest lane's centre line (r), that lane's half width (g), puddles (b) ----
  // computed exactly at 25 cm, so ruts and lane edges can be shaped in the shader
  const NA = phone ? 1024 : 1280, ca = NA / (2 * R), DMAX = 12;
  const dist = new Float32Array(NA * NA).fill(DMAX), half = new Float32Array(NA * NA), pud = new Float32Array(NA * NA);
  if (!flat) for (const l of lines) {
    const hw = (l.k === "trail" ? l.w * 0.55 : l.w * 0.6);
    for (let k = 1; k < l.p.length; k++) {
      const [ax, ay] = l.p[k - 1], [bx, by] = l.p[k];
      const i0 = Math.max(0, Math.floor((Math.min(ax, bx) - DMAX + R) * ca)), i1 = Math.min(NA - 1, Math.ceil((Math.max(ax, bx) + DMAX + R) * ca));
      const j0 = Math.max(0, Math.floor((R - Math.max(ay, by) - DMAX) * ca)), j1 = Math.min(NA - 1, Math.ceil((R - Math.min(ay, by) + DMAX) * ca));
      const vx = bx - ax, vy = by - ay, L2 = vx * vx + vy * vy || 1;
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const x = i / ca - R, y = R - j / ca, t = Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / L2));
        const d = Math.hypot(x - ax - vx * t, y - ay - vy * t), o = j * NA + i;
        // a wider lane wins where two meet, so junctions open out
        if (d - hw < dist[o] - half[o]) { dist[o] = Math.min(DMAX, d); half[o] = hw; }
      }
      // puddles: elongated, lying in the wheel ruts of roads (none on footpaths)
      if (hw < 2) continue;
      const L = Math.sqrt(L2), ux = vx / L, uy = vy / L, nx = -uy, ny = ux;
      const tr = l.k === "track";
      for (let s = 0; s < L; s += tr ? 1.6 + hash(ax + s) * 1.5 : 2.3 + hash(ax + s) * 2.5) {
        const x = ax + vx * (s / L), y = ay + vy * (s / L), hv = hash(x * 1.31 + y * 2.17) * (tr ? 0.9 : 1.67);
        if (hv > 0.3) continue;
        const side = hash(x * 3.3 - y) < 0.5 ? -1 : 1, off = side * (hash(x + y * 7.1) < 0.75 ? 0.95 : 2.45);
        const cx = x + nx * off, cy = y + ny * off;
        // on the cart track: long streaks of standing water in the ruts, metres long
        const ra = tr ? 1.6 + (hv / 0.3) * 3.2 : 0.35 + (hv / 0.3) * 0.9, rb = tr ? 0.28 + hash(y * 5.1) * 0.3 : 0.12 + hash(y * 5.1) * 0.16;
        const r = Math.ceil(ra * ca) + 2, ci = Math.round((cx + R) * ca), cj = Math.round((R - cy) * ca);
        for (let j = cj - r; j <= cj + r; j++) for (let i = ci - r; i <= ci + r; i++) {
          if (i < 0 || j < 0 || i >= NA || j >= NA) continue;
          const px = i / ca - R - cx, py = R - j / ca - cy, a1 = (px * ux + py * uy) / ra, b1 = (-px * uy + py * ux) / rb;
          const q = 1 - Math.hypot(a1, b1) + (vnoise(px * 3.1, py * 3.1) - 0.5) * 0.35;
          if (q > 0) pud[j * NA + i] = Math.max(pud[j * NA + i], Math.min(1, q * 2.5));
        }
      }
    }
  }
  // puddles on the trodden frontage: a few broad shallow ones where carts turn and feet go
  fronts.forEach((f, fi) => {
    const n = Math.floor(hash(fi * 3.7 + 1) * 2.6);
    for (let k = 0; k < n; k++) {
      const a = (hash(fi * 5.1 + k) - 0.5) * 2 * (f.hw + 0.5), t = 1.5 + hash(fi * 2.3 + k * 1.9) * Math.max(0.5, f.M - 1.5);
      const cx = f.c[0] + f.n[0] * t + f.e[0] * a, cy = f.c[1] + f.n[1] * t + f.e[1] * a;
      const ra = 0.5 + hash(fi + k * 7.7) * 1.2, rb = ra * (0.22 + hash(fi * 9.1 + k) * 0.25), th = hash(fi * 1.3 + k * 3.3) * 3.14;
      const ux = Math.cos(th), uy = Math.sin(th), r = Math.ceil(ra * ca) + 2, ci = Math.round((cx + R) * ca), cj = Math.round((R - cy) * ca);
      for (let j = cj - r; j <= cj + r; j++) for (let i = ci - r; i <= ci + r; i++) {
        if (i < 0 || j < 0 || i >= NA || j >= NA) continue;
        const px = i / ca - R - cx, py = R - j / ca - cy, a1 = (px * ux + py * uy) / ra, b1 = (-px * uy + py * ux) / rb;
        const q = 1 - Math.hypot(a1, b1) + (vnoise(px * 2.3 + k, py * 2.3) - 0.5) * 0.7 + (vnoise(px * 6.1, py * 6.1 + k) - 0.5) * 0.25;
        if (q > 0) pud[j * NA + i] = Math.max(pud[j * NA + i], Math.min(1, q * 2.2));
      }
    }
  });
  const cA = document.createElement("canvas"); cA.width = cA.height = NA;
  { const g = cA.getContext("2d"), im = g.createImageData(NA, NA);
    for (let o = 0; o < NA * NA; o++) { im.data[4 * o] = Math.round(dist[o] / DMAX * 255); im.data[4 * o + 1] = Math.round(half[o] / 6 * 255); im.data[4 * o + 2] = Math.round(pud[o] * 255); im.data[4 * o + 3] = 255; }
    g.putImageData(im, 0, 0); }

  // ---- B: r = trodden yard (round houses), g = shade (wall feet, crowns), b = long grass ----
  const N = phone ? 768 : 1024, px = N / (2 * R);
  const toPx = (x, y) => [(x + R) * px, (R - y) * px];
  const cB = document.createElement("canvas"); cB.width = cB.height = N; const gB = cB.getContext("2d");
  gB.fillStyle = "#000"; gB.fillRect(0, 0, N, N);
  const ring = (w, width, style, blur) => {
    gB.save(); gB.filter = `blur(${blur * px}px)`; gB.strokeStyle = style; gB.lineWidth = width * px; gB.lineJoin = "round"; gB.beginPath();
    w.p.forEach(([x, y], i) => { const [a, b] = toPx(x, y); if (i) gB.lineTo(a, b); else gB.moveTo(a, b); }); gB.closePath(); gB.stroke(); gB.restore();
  };
  if (!flat) for (const w of walls) { ring(w, 4.5, "rgba(255,0,0,0.55)", 2.0); }
  // the frontage lanes, full red: trodden to mud from the house fronts out to the road
  for (const f of fronts) {
    gB.save(); gB.filter = `blur(${1.2 * px}px)`; gB.fillStyle = "rgba(255,0,0,1)"; gB.beginPath();
    const P = (a, t) => toPx(f.c[0] + f.n[0] * t + f.e[0] * a, f.c[1] + f.n[1] * t + f.e[1] * a);
    const w0 = f.hw + 0.6, w1 = f.hw + 1.2;
    [[-w0, -0.6], [w0, -0.6], [w1, f.M], [-w1, f.M]].forEach(([a, t], i) => { const [x, y] = P(a, t); if (i) gB.lineTo(x, y); else gB.moveTo(x, y); });
    gB.closePath(); gB.fill();
    // the worn track on to the road
    if (f.D > f.M + 0.5) { gB.strokeStyle = "rgba(255,0,0,1)"; gB.lineWidth = 2.4 * px; gB.lineCap = "round"; gB.beginPath(); gB.moveTo(...P(f.track, f.M - 1)); gB.lineTo(...P(f.track * 0.7, f.D + 1.5)); gB.stroke(); }
    gB.restore();
  }
  gB.globalCompositeOperation = "lighter";
  if (!flat) for (const w of walls) ring(w, 1.0, "rgba(0,230,0,1)", 0.5);
  gB.globalCompositeOperation = "source-over";
  for (const t of trees) {
    const [a, b] = toPx(t.x, t.y), r = Math.max(1.5, t.h * 0.42) * px;
    const gr = gB.createRadialGradient(a, b, 0, a, b, r);
    gr.addColorStop(0, "rgba(90,190,0,1)"); gr.addColorStop(1, "rgba(0,0,0,0)");
    gB.fillStyle = gr; gB.beginPath(); gB.arc(a, b, r, 0, 6.283); gB.fill();
  }
  {
    const im = gB.getImageData(0, 0, N, N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const x = i / px - R, y = R - j / px, o = 4 * (j * N + i);
      const n = vnoise(x / 9, y / 9) * 0.6 + vnoise(x / 3.1, y / 3.1) * 0.4;
      im.data[o + 2] = Math.max(0, Math.min(255, (n - 0.4) * 2.5 * 255));
      im.data[o] = Math.min(255, im.data[o] + Math.max(0, (vnoise(x / 6 + 7, y / 6 - 3) - 0.6) * 2.5) * 255);
    }
    gB.putImageData(im, 0, 0);
  }
  const tA = new THREE.CanvasTexture(cA), tB = new THREE.CanvasTexture(cB);
  for (const t of [tA, tB]) { t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; t.needsUpdate = true; }

  // ---- mesh: a grid on the land, finer in the middle ----
  const step = phone ? 2 : 1.5, n = Math.ceil((2 * R) / step);
  const geo = new THREE.PlaneGeometry(2 * R, 2 * R, n, n); geo.rotateX(-Math.PI / 2);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = -p.getZ(i); p.setY(i, flat ? 0 : hAt(x, y)); }
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({ map: path.c, normalMap: path.n, roughness: 1, metalness: 0 });
  const uni = {
    tMaskA: { value: tA }, tMaskB: { value: tB }, uR: { value: R },
    tGrassC: { value: grass.c }, tGrassN: { value: grass.n }, tGrassA: { value: grass.a },
    tPathC: { value: path.c }, tPathN: { value: path.n }, tPathA: { value: path.a },
    tMudC: { value: mud.c }, tMudN: { value: mud.n }, tMudA: { value: mud.a }, ...groundWeather,
  };
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uni);
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vW;")
      .replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvW = (modelMatrix * vec4(transformed, 1.0)).xz * vec2(1.0, -1.0);");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>
        varying vec2 vW; uniform float uR, uWet, uFrost;
        uniform sampler2D tMaskA, tMaskB, tGrassC, tGrassN, tGrassA, tPathC, tPathN, tPathA, tMudC, tMudN, tMudA;
        vec2 rot(vec2 p, float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c) * p; }
        float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5); float b = fract(sin(dot(i + vec2(1, 0), vec2(127.1, 311.7))) * 43758.5);
          float c = fract(sin(dot(i + vec2(0, 1), vec2(127.1, 311.7))) * 43758.5); float d = fract(sin(dot(i + vec2(1, 1), vec2(127.1, 311.7))) * 43758.5);
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
        // a photo tile sampled twice at different turns and sizes, blended by slow noise: no visible repeat
        struct G { vec3 c; vec3 n; float r; float ao; float h; };
        G layer(sampler2D C, sampler2D Nn, sampler2D A, vec2 w, float size, float k){
          G g; vec2 uv = w / size, uv2 = rot(w, 1.7) / (size * 1.37) + 0.31;
          g.c = mix(texture2D(C, uv).rgb, texture2D(C, uv2).rgb, k);
          g.n = mix(texture2D(Nn, uv).xyz, texture2D(Nn, uv2).xyz, k) * 2.0 - 1.0;
          vec3 a = mix(texture2D(A, uv).rgb, texture2D(A, uv2).rgb, k); g.ao = a.r; g.r = a.g; g.h = a.b; return g; }`)
      .replace("#include <map_fragment>", `
        vec2 muv = vec2(vW.x + uR, vW.y + uR) / (2.0 * uR);
        vec4 mA = texture2D(tMaskA, muv), mB = texture2D(tMaskB, muv);
        float d = mA.r * 12.0, hw = mA.g * 6.0, pud = mA.b;
        float k = smoothstep(0.3, 0.7, n2(vW / 7.0));
        float big = n2(vW / 23.0) * 0.6 + n2(vW / 61.0) * 0.4;
        G gG = layer(tGrassC, tGrassN, tGrassA, vW, 7.5, k);
        G gP = layer(tPathC, tPathN, tPathA, vW, 1.9, k);
        G gM = layer(tMudC, tMudN, tMudA, vW, 2.25, k);
        // roads (wide lines) are one worn earth surface: ragged soft edges fading into the verge,
        // two wheel ruts holding water, a grassy crown between them, straw and dung. Footpaths
        // (narrow lines) are trodden grass worn through to earth, not stripes.
        bool road = hw > 2.0;
        float e = (n2(vW / 3.3) - 0.5) * 1.4 + (n2(vW / 0.9) - 0.5) * 0.6 + (n2(vW / 11.0) - 0.5) * 1.2;
        float hwE = road ? hw * 0.95 : hw * 0.45, edgeW = road ? 2.2 : 0.9;
        float lane = hw > 0.1 ? 1.0 - smoothstep(hwE - edgeW * 0.5, hwE + edgeW * 0.5, d + e * (road ? 0.7 : 0.3)) : 0.0;
        float wob = (n2(vW / 2.6) - 0.5) * 0.3 + (n2(vW / 0.7) - 0.5) * 0.06;
        float rd = d - 0.95 + wob, rd2 = d - 2.45 + wob * 1.3;
        float rut = road ? (exp(-rd * rd / 0.08) + 0.6 * exp(-rd2 * rd2 / 0.1) * smoothstep(3.0, 3.6, hw)) : 0.0;
        rut *= lane * smoothstep(0.15, 0.75, n2(vW / 3.5) * 0.7 + n2(vW / 1.1) * 0.3);
        float crown = road ? (1.0 - smoothstep(0.2, 0.62, d + (n2(vW / 1.3) - 0.5) * 0.35)) * lane : 0.0;
        float hR = -0.09 * rut + 0.03 * crown;   // rut depth in metres, for the surface slope below
        float trodden = clamp(mB.r * 1.3, 0.0, 1.0) * smoothstep(0.25, 0.65, n2(vW / 2.1) * 0.6 + mB.r * 0.6);
        // the frontage worked to mud (full red in mask B), its edge ragged
        float yard = smoothstep(0.7, 0.92, mB.r + (n2(vW / 1.7) - 0.5) * 0.2 + (n2(vW / 5.0) - 0.5) * 0.24);
        // patches of grass hold on in the mud where feet seldom go
        yard *= 1.0 - smoothstep(0.66, 0.78, n2(vW / 4.5 + 20.0) * 0.75 + n2(vW / 1.3) * 0.25) * 0.85;
        trodden *= 1.0 - yard;
        // garden beds: dark dug soil in furrows, in patches behind the houses
        float bedN = n2(vW / 7.0 + 13.0), bed = smoothstep(0.7, 0.76, bedN) * (1.0 - lane) * (1.0 - trodden) * step(mB.r, 0.25) * step(0.02, mB.r + mB.g * 0.3 + bedN - 0.7);
        float fa = n2(floor(vW / 14.0)) * 3.14159; vec2 fd = vec2(cos(fa), sin(fa));
        float furrow = 0.5 + 0.5 * sin(dot(vW, fd) * 6.2832 / 0.55);
        float wLane = lane * (road ? 1.0 - 0.75 * crown : 0.78);
        float wSoil = max(bed, trodden * 0.55 * (1.0 - lane));
        float wGr = max(0.0, 1.0 - wLane - wSoil);
        vec3 hw3 = vec3(wLane + gP.h * 0.35, wSoil + gM.h * 0.35, wGr + gG.h * 0.35); float hm = max(hw3.x, max(hw3.y, hw3.z)) - 0.18;
        hw3 = max(hw3 - hm, 0.0); hw3 /= (hw3.x + hw3.y + hw3.z + 1e-4);
        // the soil photo's harsh contrast pulled toward its own mean
        vec3 mudMean = textureLod(tMudC, vW / 40.0, 9.0).rgb;
        vec3 soil = mix(gM.c, mudMean, 0.45) * vec3(1.25, 1.1, 0.95) * mix(1.0, 0.75 + 0.5 * furrow, bed);
        vec3 dust = gP.c * vec3(1.05, 0.98, 0.88);
        dust = mix(dust, dust * vec3(0.78, 0.7, 0.6), road ? 0.55 * smoothstep(0.3, 0.8, n2(vW / 4.0)) : 0.0);   // churned, damp mud
        vec3 grassC = gG.c * vec3(0.98, 1.0, 0.8) * (0.85 + 0.3 * n2(vW / 5.0));
        grassC = mix(vec3(dot(grassC, vec3(0.3, 0.59, 0.11))), grassC, 0.68) * vec3(1.05, 1.0, 0.88);   // olive and khaki, not lawn green
        vec3 col = dust * hw3.x + soil * hw3.y + grassC * hw3.z;
        col = mix(col, grassC * 0.9, crown * 0.6 * smoothstep(0.3, 0.7, n2(vW * 1.3)));
        // the frontage: pale dry earth churned with dark wet mud, cart tracks and footprints in it
        vec2 q1 = rot(vW, n2(floor(vW / 9.0)) * 3.14);
        float churn = n2(q1 * vec2(1.9, 0.45)) * 0.5 + n2(vW * 1.3) * 0.25 + n2(vW / 3.0) * 0.25;
        float wetY = smoothstep(0.45, 0.7, churn + pud * 0.5);
        vec3 dryY = gP.c * vec3(1.22, 1.04, 0.8);
        vec3 wetYc = mix(gM.c, mudMean, 0.35) * vec3(1.05, 0.86, 0.66);
        vec3 yc = mix(dryY, wetYc, wetY * 0.85);
        yc = mix(yc, dryY * vec3(1.15, 1.12, 1.06), smoothstep(0.62, 0.85, n2(vW / 2.2 + 3.0)) * (1.0 - wetY) * 0.6);   // dried pale crust
        float tk = abs(fract(q1.y / 1.45 + n2(vW / 4.0) * 0.7) - 0.5);
        float track = (1.0 - smoothstep(0.02, 0.14, tk)) * smoothstep(0.45, 0.7, n2(vW / 6.0 + 9.0)) * smoothstep(0.3, 0.6, n2(vW * 1.1 + 4.0));
        float fp = smoothstep(0.8, 0.86, n2(vW * 5.3 + 17.0)) * smoothstep(0.55, 0.75, n2(vW / 1.5));
        yc *= 1.0 - 0.16 * track - 0.2 * fp;
        col = mix(col, yc, max(yard, road ? lane * (0.55 + 0.3 * smoothstep(0.4, 0.7, n2(vW / 6.0 + 2.0))) : 0.0));   // roads churned the same way
        hR += yard * (-0.025 * track - 0.015 * fp + 0.03 * (churn - 0.5));
        // straw and dung on the road
        float fleck = n2(vW * 7.0) * n2(vW * 2.3 + 5.0);
        float worked = max(lane, yard);
        col = mix(col, vec3(0.62, 0.52, 0.3), smoothstep(0.55, 0.75, fleck) * worked * 0.55);
        col = mix(col, vec3(0.16, 0.12, 0.07), smoothstep(0.82, 0.9, n2(vW * 1.9 + 31.0)) * max(road ? lane * 0.7 : 0.0, yard * 0.6));
        // roads read from afar as worked mud: a darker wet band, near-black ruts, pale dried ridges
        if (road) {
          float rg = lane * (exp(-pow(d - 1.65 + wob, 2.0) / 0.14) + 0.7 * exp(-pow(d - 0.2 + wob, 2.0) / 0.1) + 0.5 * exp(-pow(d - 3.1 + wob * 1.3, 2.0) / 0.2));
          col = mix(col, col * vec3(0.6, 0.54, 0.48), lane * 0.5 * smoothstep(0.3, 0.6, n2(vW / 9.0 + 3.0) * 0.6 + 0.4));
          col = mix(col, vec3(0.075, 0.058, 0.042), rut * 0.7);
          col = mix(col, col * 1.6 + vec3(0.06, 0.05, 0.035), rg * 0.55 * smoothstep(0.25, 0.6, n2(vW / 2.2 + 8.0)));
        }
        vec3 nn = gP.n * hw3.x + gM.n * hw3.y + gG.n * hw3.z;
        float rough = gP.r * hw3.x + gM.r * hw3.y + gG.r * hw3.z, aoT = gP.ao * hw3.x + gM.ao * hw3.y + gG.ao * hw3.z;
        // wet: ruts hold water, puddles stand in them and mirror the sky
        float wetK = clamp(rut * 0.6 + pud + lane * 0.35 * smoothstep(0.5, 0.8, n2(vW / 5.0)) * (road ? 1.0 : 0.0) + yard * wetY * 0.55, 0.0, 1.0);
        wetK += uWet * (0.45 + 0.4 * n2(vW / 3.0 + 12.0));
        float wet = smoothstep(0.15, 0.7, wetK);
        col *= mix(1.0, 0.62, wet); rough = mix(rough, 0.5, wet);
        float pool = smoothstep(0.38 - 0.16 * uWet, 0.6 - 0.16 * uWet, pud + (n2(vW * 1.6) - 0.5) * 0.14 + uWet * 0.08 * n2(vW / 4.0)) * worked;
        col = mix(col, col * 0.4 * vec3(0.95, 0.9, 0.8), pool); rough = mix(rough, 0.06, pool);
        nn = mix(nn, vec3((n2(vW * 2.1) - 0.5) * 0.05, (n2(vW * 2.1 + 5.0) - 0.5) * 0.05, 1.0), pool);   // muddy water, a faint ripple
        // frozen: the puddles skinned with pale, scratched ice
        col = mix(col, vec3(0.42, 0.47, 0.54) * (0.85 + 0.3 * n2(vW * 9.0)), pool * uFrost); rough = mix(rough, 0.25, pool * uFrost);
        col *= 0.74 + 0.5 * big;
        // broad wet dark patches and pale dry ones over the worked ground, as a painter would lay them
        float patchW = smoothstep(0.55, 0.75, n2(vW / 6.5 + 40.0) * 0.7 + n2(vW / 2.0) * 0.3);
        col = mix(col, col * vec3(0.62, 0.55, 0.48), patchW * worked * 0.8);
        col = mix(col, col * vec3(1.18, 1.12, 1.02), smoothstep(0.6, 0.8, n2(vW / 5.0 + 70.0)) * worked * (1.0 - patchW) * 0.7);
        float shade = 1.0 - mB.g * 0.6;
        diffuseColor.rgb = col * mix(1.0, shade, 0.7);
        float gAO = aoT * shade;`)
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor = rough;")
      .replace("#include <normal_fragment_maps>", `
        vec3 mapN = normalize(vec3(nn.xy * 1.15, max(nn.z, 0.2)));
        normal = normalize(tbn * mapN);
        // the ruts' slopes, from their depth (surface gradient)
        { vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition); float dhx = dFdx(hR), dhy = dFdy(hR) ;
          vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx); float det = dot(dpx, r1);
          vec3 gr = sign(det) * (dhx * r1 + dhy * r2) * (1.0 - pool); normal = normalize(abs(det) * normal - gr * 1.0); }`)
      .replace("#include <aomap_fragment>", `
        reflectedLight.indirectDiffuse *= gAO; reflectedLight.indirectSpecular *= mix(gAO, 2.2 * (0.55 + 0.55 * n2(vW * 0.7 + 3.0)), max(pool, wet * 0.12)); reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, vec3(dot(reflectedLight.indirectSpecular, vec3(0.33))) * vec3(1.0, 0.9, 0.75), pool * 0.5);`);
  };
  mat.customProgramCacheKey = () => "corner-ground";
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true; mesh.name = "ground";
  group.add(mesh);
  if (farR > R) group.add(farGround({ R, farR, hAt, farLines, grass, path, phone }));
  return { group, mesh, maskA: tA, maskB: tB };
}

// ---- the land beyond the corner, out to the haze: the same grass and earth, roads drawn from
// the map at a metre a pixel, a coarse grid on the real heights. It stops short under the corner.
function farGround({ R, farR, hAt, farLines, grass, path, phone }) {
  const N = phone ? 768 : 1024, px = N / (2 * farR), cv = document.createElement("canvas"); cv.width = cv.height = N;
  const g = cv.getContext("2d"); g.fillStyle = "#000"; g.fillRect(0, 0, N, N);
  g.lineCap = g.lineJoin = "round"; g.filter = `blur(${Math.max(1, px * 1.5)}px)`;
  for (const l of farLines) {
    g.strokeStyle = l.k === "trail" ? "rgba(90,0,0,1)" : "rgba(210,0,0,1)"; g.lineWidth = Math.max(1, (l.k === "trail" ? 0.8 : l.w * 0.8) * px);
    g.beginPath(); l.p.forEach(([x, y], i) => { const a = (x + farR) * px, b = (farR - y) * px; if (i) g.lineTo(a, b); else g.moveTo(a, b); }); g.stroke();
  }
  const tm = new THREE.CanvasTexture(cv); tm.colorSpace = THREE.NoColorSpace; tm.anisotropy = 4;
  const lim = 399, H = (x, y) => hAt(Math.max(-lim, Math.min(lim, x)), Math.max(-lim, Math.min(lim, y)));
  const W = farR * 4, n = phone ? 120 : 160, geo = new THREE.PlaneGeometry(W, W, n, n); geo.rotateX(-Math.PI / 2);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = -p.getZ(i); p.setY(i, H(x, y) - 0.25); }
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ map: grass.c, roughness: 1, metalness: 0 });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { tFarM: { value: tm }, tPathC2: { value: path.c }, uFarR: { value: farR }, uIn: { value: R - 3 } });
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vW2;").replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvW2 = (modelMatrix * vec4(transformed, 1.0)).xz * vec2(1.0, -1.0);");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
      varying vec2 vW2; uniform sampler2D tFarM, tPathC2; uniform float uFarR, uIn;
      float fn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5), b = fract(sin(dot(i + vec2(1, 0), vec2(127.1, 311.7))) * 43758.5);
        float c = fract(sin(dot(i + vec2(0, 1), vec2(127.1, 311.7))) * 43758.5), d = fract(sin(dot(i + vec2(1, 1), vec2(127.1, 311.7))) * 43758.5);
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }`)
      .replace("#include <map_fragment>", `
      if (abs(vW2.x) < uIn && abs(vW2.y) < uIn) discard;
      vec3 gc = mix(texture2D(map, vW2 / 7.5).rgb, texture2D(map, vW2 / 23.0 + 0.3).rgb, 0.5) * vec3(0.92, 1.04, 0.82);
      gc *= 0.8 + 0.4 * (fn(vW2 / 37.0) * 0.6 + fn(vW2 / 9.0) * 0.4);
      gc = mix(gc, gc * vec3(1.15, 1.0, 0.7), smoothstep(0.6, 0.8, fn(vW2 / 60.0 + 4.0)) * 0.6);   // hay meadows
      vec2 muv = (vW2 + uFarR) / (2.0 * uFarR); float road = 0.0;
      if (muv.x > 0.0 && muv.x < 1.0 && muv.y > 0.0 && muv.y < 1.0) road = texture2D(tFarM, muv).r;
      vec3 pc = texture2D(tPathC2, vW2 / 1.9).rgb * vec3(0.72, 0.64, 0.52);
      diffuseColor.rgb = mix(gc, pc, smoothstep(0.25, 0.7, road + (fn(vW2 / 2.0) - 0.5) * 0.3));`);
  };
  mat.customProgramCacheKey = () => "corner-far-ground";
  const mesh = new THREE.Mesh(geo, mat); mesh.receiveShadow = true; mesh.name = "far-ground";
  return mesh;
}
