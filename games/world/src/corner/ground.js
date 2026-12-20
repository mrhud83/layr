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

export async function buildGround({ base, R, hAt, lines, walls, trees, phone, flat }) {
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
      // puddles: in the low, wet spots along the lane, larger where it is wide
      const L = Math.sqrt(L2);
      for (let s = 0; s < L; s += 2.6) {
        const x = ax + vx * (s / L), y = ay + vy * (s / L), hv = hash(x * 1.31 + y * 2.17);
        const thr = l.k === "trail" ? 0.04 : 0.42;
        if (hv > thr) continue;
        const nx = -vy / L, ny = vx / L, off = (hash(x * 3.3 - y) - 0.5) * hw * 1.1, cx = x + nx * off, cy = y + ny * off;
        const ra = 0.9 + (hv / thr) * 2.6, rb = ra * (0.45 + hash(y * 5.1) * 0.35), ux = vx / L, uy = vy / L;
        const r = Math.ceil(ra * ca) + 2, ci = Math.round((cx + R) * ca), cj = Math.round((R - cy) * ca);
        for (let j = cj - r; j <= cj + r; j++) for (let i = ci - r; i <= ci + r; i++) {
          if (i < 0 || j < 0 || i >= NA || j >= NA) continue;
          const px = i / ca - R - cx, py = R - j / ca - cy, a1 = (px * ux + py * uy) / ra, b1 = (-px * uy + py * ux) / rb;
          const q = 1 - Math.hypot(a1, b1) + (vnoise(px * 2.1 + i * 0, py * 2.1) - 0.5) * 0.5;
          if (q > 0) pud[j * NA + i] = Math.max(pud[j * NA + i], Math.min(1, q * 2.2));
        }
      }
    }
  }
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
  if (!flat) for (const w of walls) { ring(w, 4.5, "rgba(255,0,0,0.55)", 2.0); ring(w, 1.0, "rgba(0,255,0,0.9)", 0.5); }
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
    tMudC: { value: mud.c }, tMudN: { value: mud.n }, tMudA: { value: mud.a },
  };
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uni);
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vW;")
      .replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvW = (modelMatrix * vec4(transformed, 1.0)).xz * vec2(1.0, -1.0);");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>
        varying vec2 vW; uniform float uR;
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
        // the lane: ragged edges, two wheel ruts, a raised crown between them
        float e = (n2(vW / 3.0) - 0.5) * 1.3 + (n2(vW / 0.8) - 0.5) * 0.4;
        float lane = hw > 0.1 ? 1.0 - smoothstep(hw * 0.8 - 0.1, hw * 1.2 + 0.25, d + e * min(1.0, hw / 3.0)) : 0.0;
        float wob = (n2(vW / 2.2) - 0.5) * 0.35;
        float rd = d - (hw > 2.0 ? 0.9 : 0.0) + wob, rut = hw > 2.0 ? exp(-rd * rd / 0.16) : exp(-(d + wob) * (d + wob) / 0.12) * 0.5;
        rut *= lane * (0.55 + 0.45 * n2(vW / 4.0));
        float hR = -0.11 * rut;   // rut depth in metres, for the surface slope below
        // mix: grass in the quiet places, trodden dirt in yards and lane edges, mud in the lane
        // three grounds: packed tan earth on the lanes, rich brown soil around the houses, grass in patches
        float yard = clamp(mB.r * 1.1, 0.0, 1.0) * smoothstep(0.2, 0.6, n2(vW / 2.5) + mB.r * 0.5);
        float wGr = (1.0 - lane) * (1.0 - yard * 0.7) * smoothstep(0.3, 0.5, big * 0.7 + mB.b * 0.5);
        float wLane = lane * (1.0 - 0.8 * rut);
        float wSoil = max(0.0, 1.0 - wGr - wLane);
        vec3 hw3 = vec3(wLane + gP.h * 0.4, wSoil + gM.h * 0.4, wGr + gG.h * 0.4); float hm = max(hw3.x, max(hw3.y, hw3.z)) - 0.15;
        hw3 = max(hw3 - hm, 0.0); hw3 /= (hw3.x + hw3.y + hw3.z + 1e-4);
        vec3 soil = gM.c * vec3(1.55, 1.3, 1.02), dust = gP.c * vec3(1.18, 1.08, 0.95);
        vec3 col = dust * hw3.x + soil * hw3.y + gG.c * vec3(0.95, 1.05, 0.9) * hw3.z;
        vec3 nn = gP.n * hw3.x + gM.n * hw3.y + gG.n * hw3.z;
        float rough = gP.r * hw3.x + gM.r * hw3.y + gG.r * hw3.z, aoT = gP.ao * hw3.x + gM.ao * hw3.y + gG.ao * hw3.z;
        // wet: ruts hold water, puddles stand in the low spots and mirror the sky
        float wetK = clamp(rut * 0.9 + pud + lane * 0.3 * smoothstep(0.55, 0.85, n2(vW / 5.0)), 0.0, 1.0);
        float wet = smoothstep(0.15, 0.7, wetK);
        col *= mix(1.0, 0.68, wet); rough = mix(rough, 0.3, wet);
        float pool = smoothstep(0.38, 0.7, pud + rut * 0.45 - gM.h * 0.3 + (n2(vW * 1.7) - 0.5) * 0.25);
        col = mix(col, col * 0.3, pool); rough = mix(rough, 0.03, pool); nn = mix(nn, vec3(0.0, 0.0, 1.0), pool);
        col *= 0.82 + 0.36 * big;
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
        reflectedLight.indirectDiffuse *= gAO; reflectedLight.indirectSpecular *= mix(gAO, 3.4, max(pool, wet * 0.3)); reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, vec3(dot(reflectedLight.indirectSpecular, vec3(0.33))) * vec3(1.05, 1.0, 0.92), pool * 0.35);`);
  };
  mat.customProgramCacheKey = () => "corner-ground";
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true; mesh.name = "ground";
  group.add(mesh);
  return { group, mesh, maskA: tA, maskB: tB };
}
