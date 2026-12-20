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
    withHeight ? loadTex(`${base}tex/${name}-h.webp`, false) : null,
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
  const [grass, mud, wet, dirt] = await Promise.all([loadSet(base, "grass", true), loadSet(base, "mud", true), loadSet(base, "wetmud", true), loadSet(base, "dirt", true)]);

  // ---- masks: 1024 px across the square ----
  const N = phone ? 768 : 1024, px = N / (2 * R);
  const toPx = (x, y) => [(x + R) * px, (R - y) * px];
  const mk = () => { const c = document.createElement("canvas"); c.width = c.height = N; const g = c.getContext("2d"); return [c, g]; };
  const [cA, gA] = mk(), [cB, gB] = mk();
  // A: r = lane mud, g = wet / puddles, b = ruts
  gA.fillStyle = "#000"; gA.fillRect(0, 0, N, N);
  gA.lineCap = gA.lineJoin = "round";
  const stroke = (g, pts, w, style, blur = 0) => {
    g.save(); g.filter = blur ? `blur(${blur * px}px)` : "none"; g.strokeStyle = style; g.lineWidth = w * px; g.beginPath();
    pts.forEach(([x, y], i) => { const [a, b] = toPx(x, y); if (i) g.lineTo(a, b); else g.moveTo(a, b); }); g.stroke(); g.restore();
  };
  const offset = (pts, d) => pts.map(([x, y], i) => {
    const [ax, ay] = pts[Math.max(0, i - 1)], [bx, by] = pts[Math.min(pts.length - 1, i + 1)];
    const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1; return [x - (dy / L) * d, y + (dx / L) * d];
  });
  if (!flat) {
    for (const l of lines) {
      const road = l.k !== "trail", w = road ? l.w * 1.1 : l.w * 0.9;
      stroke(gA, l.p, w + 2.5, "rgba(255,0,0,0.35)", 2.2);
      stroke(gA, l.p, w, "rgba(255,0,0,1)", 0.9);
      if (road) {
        for (const s of [-1, 1]) {
          const rp = offset(l.p, s * 0.78);
          stroke(gA, rp, 0.42, "rgba(0,0,255,1)", 0.25);
          stroke(gA, rp, 0.5, "rgba(0,150,0,1)", 0.4);
        }
      }
    }
    // puddles: low, wet patches along the lanes, larger where lanes meet
    for (const l of lines) for (let i = 1; i < l.p.length; i++) {
      const [ax, ay] = l.p[i - 1], [bx, by] = l.p[i], L = Math.hypot(bx - ax, by - ay);
      for (let s = 0; s < L; s += 3.5) {
        const t = s / L, x = ax + (bx - ax) * t, y = ay + (by - ay) * t, hv = hash(x * 1.3 + y * 2.1);
        if (hv > (l.k === "trail" ? 0.15 : 0.42)) continue;
        const dx = (by - ay) / L, dy = -(bx - ax) / L, off = (hash(x + y * 3) - 0.5) * l.w * 0.6;
        const [a, b] = toPx(x + dx * off, y + dy * off), r = (0.6 + hv * 2.4) * px;
        gA.save(); gA.filter = `blur(${0.5 * px}px)`; gA.fillStyle = `rgba(0,255,0,${0.75 + hv * 0.25})`; gA.beginPath(); gA.ellipse(a, b, r * (1.4 + hash(x) * 1.2), r, Math.atan2(by - ay, bx - ax), 0, 6.283); gA.fill(); gA.restore();
      }
    }
  }
  // B: r = trodden dirt (round houses, under trees), g = shade (wall feet, canopy), b = grass gone long
  gB.fillStyle = "#000"; gB.fillRect(0, 0, N, N);
  if (!flat) {
    for (const w of walls) {
      gB.save(); gB.filter = `blur(${2.2 * px}px)`; gB.strokeStyle = "rgba(255,0,0,0.9)"; gB.lineWidth = 5 * px; gB.lineJoin = "round"; gB.beginPath();
      w.p.forEach(([x, y], i) => { const [a, b] = toPx(x, y); if (i) gB.lineTo(a, b); else gB.moveTo(a, b); }); gB.closePath(); gB.stroke(); gB.restore();
      gB.save(); gB.filter = `blur(${0.6 * px}px)`; gB.strokeStyle = "rgba(0,255,0,0.85)"; gB.lineWidth = 1.2 * px; gB.beginPath();
      w.p.forEach(([x, y], i) => { const [a, b] = toPx(x, y); if (i) gB.lineTo(a, b); else gB.moveTo(a, b); }); gB.closePath(); gB.stroke(); gB.restore();
    }
  }
  for (const t of trees) {
    const [a, b] = toPx(t.x, t.y), r = Math.max(1.5, t.h * 0.35) * px;
    const gr = gB.createRadialGradient(a, b, 0, a, b, r);
    gr.addColorStop(0, "rgba(140,170,0,1)"); gr.addColorStop(1, "rgba(0,0,0,0)");
    gB.fillStyle = gr; gB.beginPath(); gB.arc(a, b, r, 0, 6.283); gB.fill();
  }
  // long grass in the quiet places: noise, away from lanes and houses
  {
    const im = gB.getImageData(0, 0, N, N), ia = gA.getImageData(0, 0, N, N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const x = i / px - R, y = R - j / px, o = 4 * (j * N + i);
      const n = vnoise(x / 9, y / 9) * 0.6 + vnoise(x / 3.1, y / 3.1) * 0.4;
      const free = (1 - ia.data[o] / 255) * (1 - im.data[o] / 255);
      im.data[o + 2] = Math.max(0, Math.min(255, (n - 0.45) * 3 * free * 255));
      // dirt patches break the grass
      im.data[o] = Math.min(255, im.data[o] + Math.max(0, (vnoise(x / 6 + 7, y / 6 - 3) - 0.62) * 3) * 255);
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

  const mat = new THREE.MeshStandardMaterial({ map: mud.c, normalMap: mud.n, roughness: 1, metalness: 0 });
  const uni = {
    tMaskA: { value: tA }, tMaskB: { value: tB }, uR: { value: R },
    tGrassC: { value: grass.c }, tGrassN: { value: grass.n }, tGrassA: { value: grass.a }, tGrassH: { value: grass.h },
    tMudC: { value: mud.c }, tMudN: { value: mud.n }, tMudA: { value: mud.a }, tMudH: { value: mud.h },
    tWetC: { value: wet.c }, tWetN: { value: wet.n }, tWetA: { value: wet.a },
    tDirtC: { value: dirt.c }, tDirtN: { value: dirt.n }, tDirtA: { value: dirt.a }, tDirtH: { value: dirt.h },
  };
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uni);
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vW;")
      .replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvW = (modelMatrix * vec4(transformed, 1.0)).xz * vec2(1.0, -1.0);");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>
        varying vec2 vW; uniform float uR;
        uniform sampler2D tMaskA, tMaskB, tGrassC, tGrassN, tGrassA, tGrassH, tMudC, tMudN, tMudA, tMudH, tWetC, tWetN, tWetA, tDirtC, tDirtN, tDirtA, tDirtH;
        vec2 rot(vec2 p, float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c) * p; }
        float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5); float b = fract(sin(dot(i + vec2(1, 0), vec2(127.1, 311.7))) * 43758.5);
          float c = fract(sin(dot(i + vec2(0, 1), vec2(127.1, 311.7))) * 43758.5); float d = fract(sin(dot(i + vec2(1, 1), vec2(127.1, 311.7))) * 43758.5);
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
        // a photo tile sampled twice at different turns, blended by slow noise: no visible repeat
        vec4 tile2(sampler2D t, vec2 w, float size, float k){ vec4 a = texture2D(t, w / size); vec4 b = texture2D(t, rot(w, 1.7) / (size * 1.37) + 0.31); return mix(a, b, k); }
        struct G { vec3 c; vec3 n; float r; float ao; float h; };
        G layer(sampler2D C, sampler2D Nn, sampler2D A, vec2 w, float size, float k){
          G g; vec2 uv = w / size, uv2 = rot(w, 1.7) / (size * 1.37) + 0.31;
          g.c = mix(texture2D(C, uv).rgb, texture2D(C, uv2).rgb, k);
          g.n = mix(texture2D(Nn, uv).xyz, texture2D(Nn, uv2).xyz, k) * 2.0 - 1.0;
          vec3 a = mix(texture2D(A, uv).rgb, texture2D(A, uv2).rgb, k); g.ao = a.r; g.r = a.g; g.h = 0.5; return g; }`)
      .replace("#include <map_fragment>", `
        vec2 muv = vec2(vW.x + uR, uR - vW.y) / (2.0 * uR); muv.y = 1.0 - muv.y;
        vec4 mA = texture2D(tMaskA, muv), mB = texture2D(tMaskB, muv);
        float k = smoothstep(0.3, 0.7, n2(vW / 7.0));
        float big = n2(vW / 23.0) * 0.6 + n2(vW / 61.0) * 0.4;
        G gG = layer(tGrassC, tGrassN, tGrassA, vW, 2.0, k);
        G gM = layer(tMudC, tMudN, tMudA, vW, 2.25, k);
        G gW = layer(tWetC, tWetN, tWetA, vW, 1.3, k);
        G gD = layer(tDirtC, tDirtN, tDirtA, vW, 3.15, k);
        float hG = tile2(tGrassH, vW, 2.0, k).r, hM = tile2(tMudH, vW, 2.25, k).r, hD = tile2(tDirtH, vW, 3.15, k).r;
        // weights, sharpened by each surface's height so stones stand out of mud and grass tufts out of dirt
        float wM = mA.r, wD = clamp(mB.r + 0.15, 0.0, 1.0) * (1.0 - wM), wG = clamp(1.0 - wM - wD, 0.0, 1.0);
        wG *= smoothstep(0.25, 0.75, big + mB.b * 0.6 - mB.r * 0.5 - mA.r);
        wD = 1.0 - wM - wG;
        vec3 hw = vec3(wM + hM * 0.35, wD + hD * 0.35, wG + hG * 0.35); float hm = max(hw.x, max(hw.y, hw.z)) - 0.12;
        hw = max(hw - hm, 0.0); hw /= (hw.x + hw.y + hw.z + 1e-4);
        vec3 col = gM.c * hw.x + gD.c * hw.y + gG.c * hw.z;
        vec3 nn = gM.n * hw.x + gD.n * hw.y + gG.n * hw.z;
        float rough = gM.r * hw.x + gD.r * hw.y + gG.r * hw.z, aoT = gM.ao * hw.x + gD.ao * hw.y + gG.ao * hw.z;
        // wet mud in the ruts and puddles; standing water shines like a mirror of the sky
        float wetK = clamp(mA.g * 1.2 + mA.b * 0.6, 0.0, 1.0) * (0.75 + 0.25 * n2(vW * 0.9));
        float sink = hM * 0.5 + 0.5 * gW.h;
        col = mix(col, gW.c * 0.8, smoothstep(0.15, 0.6, wetK) * 0.85);
        nn = mix(nn, gW.n, smoothstep(0.15, 0.6, wetK));
        float pool = smoothstep(0.62, 0.8, wetK - hM * 0.25);
        col *= mix(1.0, 0.55, smoothstep(0.1, 0.5, wetK));     // wet ground is darker
        rough = mix(rough, 0.35, smoothstep(0.2, 0.6, wetK));
        col = mix(col, col * 0.35, pool); rough = mix(rough, 0.03, pool); nn = mix(nn, vec3(0.0, 0.0, 1.0), pool * 0.92);
        // big slow changes of tone, as real ground has
        col *= 0.82 + 0.36 * big;
        // shade at wall feet and under crowns
        float shade = 1.0 - mB.g * 0.55;
        diffuseColor.rgb = col * shade;
        float gAO = aoT * shade;`)
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor = rough;")
      .replace("#include <normal_fragment_maps>", `
        vec3 mapN = normalize(vec3(nn.xy * 1.1, max(nn.z, 0.2)));
        normal = normalize(tbn * mapN);`)
      .replace("#include <aomap_fragment>", `
        reflectedLight.indirectDiffuse *= gAO; reflectedLight.indirectSpecular *= mix(gAO, 1.0, pool);`)
      .replace("#include <lights_fragment_begin>", "#include <lights_fragment_begin>");
  };
  mat.customProgramCacheKey = () => "corner-ground";
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true; mesh.name = "ground";
  group.add(mesh);
  return { group, mesh, maskA: tA, maskB: tB };
}
