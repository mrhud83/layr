// What moves in the old town: smoke from chimneys and the forge, birds wheeling over the roofs,
// motes drifting in the low sun, and at night a soft halo round every lantern and window lamp.
// All of it is a few point and instance draws whose motion is worked out on the graphics card
// from the time, so the cost per frame is the same however long it runs.
import * as THREE from "three";
import { buildFolk } from "./town-folk.js";

const smokeVS = `attribute float seed; attribute float dark; uniform float uTime, uWind, uScale; uniform vec2 uWindDir;
  varying float vA; varying float vDark;
  void main() {
    float life = 9.0, t = mod(uTime + seed * life, life) / life;
    vec3 p = position;
    p.y += t * 22.0;
    p.xz += uWindDir * (t * t * 14.0 * uWind) + vec2(sin(seed * 40.0 + uTime * 0.7), cos(seed * 31.0 + uTime * 0.5)) * t * 2.5;
    vec4 mv = viewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = min(uScale * (1.6 + t * 9.0) / -mv.z, 220.0);
    vA = (1.0 - t) * smoothstep(0.0, 0.08, t); vDark = dark;
  }`;
const smokeFS = `uniform vec3 uColor; uniform float uNight; varying float vA; varying float vDark;
  void main() { vec2 d = gl_PointCoord - 0.5; float r = dot(d, d) * 4.0; if (r > 1.0) discard;
    float a = (1.0 - r) * (1.0 - r) * vA * 0.075;
    gl_FragColor = vec4(mix(uColor, uColor * 0.35, vDark) * (1.0 - uNight * 0.75), a); }`;

const glowVS = `attribute vec3 tint; attribute float size; uniform float uScale, uNight, uTime; varying vec3 vC; varying float vA;
  void main() { vec4 mv = viewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
    float flick = 0.85 + 0.15 * sin(uTime * 9.0 + position.x * 3.0) * sin(uTime * 5.3 + position.z);
    gl_PointSize = min(uScale * size * 1.4 / -mv.z, 90.0); vC = tint * flick; vA = uNight; }`;
const glowFS = `varying vec3 vC; varying float vA;
  void main() { vec2 d = gl_PointCoord - 0.5; float r = length(d) * 2.0; if (r > 1.0) discard;
    float a = exp(-r * r * 6.0) * 0.9 + exp(-r * 18.0) * 0.6; gl_FragColor = vec4(vC * a * 2.5 * vA, 1.0); }`;

export function buildLife(town, { phone }) {
  const group = new THREE.Group(), U = town.U;
  const shared = { uTime: U.uTime, uWind: U.uWind, uNight: U.uNight, uScale: { value: 600 }, uWindDir: { value: new THREE.Vector2(0.8, -0.3) } };

  // Smoke: a column of puffs over every chimney, the forge darker.
  const smoke = new THREE.Points(new THREE.BufferGeometry(), new THREE.ShaderMaterial({
    uniforms: { ...shared, uColor: { value: new THREE.Color(0xb2aea8) } }, vertexShader: smokeVS, fragmentShader: smokeFS,
    transparent: true, depthWrite: false,
  }));
  smoke.frustumCulled = false;
  function setSmoke() {
    const list = town.smokeNow().filter((s, i) => s.dark || (i * 0.618) % 1 < 0.45).slice(0, phone ? 60 : 180), per = phone ? 10 : 16, P = [], S = [], D = [];
    for (const s of list) for (let i = 0; i < per; i++) { P.push(s.x, s.z + 0.5, -s.y); S.push(i / per + Math.random() * 0.02); D.push(s.dark ? 1 : 0); }
    const g = smoke.geometry;
    g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
    g.setAttribute("seed", new THREE.Float32BufferAttribute(S, 1));
    g.setAttribute("dark", new THREE.Float32BufferAttribute(D, 1));
  }
  setSmoke();
  group.add(smoke);

  // Night glows: a halo round every lamp, torch, forge and lit window lamp.
  const glow = new THREE.Points(new THREE.BufferGeometry(), new THREE.ShaderMaterial({
    uniforms: shared, vertexShader: glowVS, fragmentShader: glowFS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  glow.frustumCulled = false;
  function setGlows() {
    const P = [], C = [], S = [];
    for (const g of town.glowsNow()) { P.push(g.x, g.z, -g.y); C.push(...(g.c || [1, 0.6, 0.3])); S.push(g.s || 4); }
    const geo = glow.geometry;
    geo.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
    geo.setAttribute("tint", new THREE.Float32BufferAttribute(C, 3));
    geo.setAttribute("size", new THREE.Float32BufferAttribute(S, 1));
  }
  setGlows();
  group.add(glow);

  // Birds: a few flocks, each bird a flapping V, circling on slow loops.
  const flocks = phone ? 3 : 6, per = phone ? 9 : 14;
  const bg = new THREE.BufferGeometry();
  bg.setAttribute("position", new THREE.Float32BufferAttribute([-0.5, 0, -0.1, 0, 0, 0.12, 0, 0, -0.05, 0.5, 0, -0.1, 0, 0, 0.12, 0, 0, -0.05], 3));
  bg.setAttribute("wing", new THREE.Float32BufferAttribute([1, 0, 0, 1, 0, 0], 1));
  const birdMat = new THREE.ShaderMaterial({
    uniforms: { uTime: U.uTime, uNight: U.uNight }, side: THREE.DoubleSide,
    vertexShader: `attribute float wing; attribute vec4 orbit; uniform float uTime; varying float vN;
      void main() {
        float a = uTime * orbit.w + orbit.z;
        vec3 c = vec3(orbit.x + cos(a) * 60.0, 48.0 + sin(a * 2.3) * 6.0 + orbit.y * 0.0, -(orbit.y + sin(a) * 45.0));
        vec3 fwd = normalize(vec3(-sin(a), 0.0, -cos(a)) * sign(orbit.w));
        vec3 side = normalize(cross(vec3(0.0, 1.0, 0.0), fwd));
        vec3 p = position; p.y += wing * sin(uTime * 9.0 + orbit.z * 13.0) * 0.35;
        vec3 w = c + (side * p.x + vec3(0.0, p.y, 0.0) + fwd * p.z) * 1.4 + vec3(instanceMatrix[3]);
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
      }`,
    fragmentShader: "void main() { gl_FragColor = vec4(0.06, 0.05, 0.05, 1.0); }",
  });
  const birds = new THREE.InstancedMesh(bg, birdMat, flocks * per);
  const orbit = new Float32Array(flocks * per * 4), d = new THREE.Object3D();
  const half = town.scene.half * 0.6;
  for (let f = 0; f < flocks; f++) {
    const cx = (Math.random() - 0.5) * half * 2, cy = (Math.random() - 0.5) * half * 2, sp = (0.12 + Math.random() * 0.1) * (Math.random() < 0.5 ? -1 : 1), ph = Math.random() * 6;
    for (let i = 0; i < per; i++) {
      const k = f * per + i;
      orbit.set([cx, cy, ph + i * 0.05 * Math.sign(sp), sp], k * 4);
      d.position.set((Math.random() - 0.5) * 14, town.hAt(cx, cy) + (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 14); d.updateMatrix();
      birds.setMatrixAt(k, d.matrix);
    }
  }
  bg.setAttribute("orbit", new THREE.InstancedBufferAttribute(orbit, 4));
  birds.frustumCulled = false;
  group.add(birds);

  // Motes: specks in the air near the eye, lit when the sun is low behind them.
  const motes = new THREE.Points(new THREE.BufferGeometry(), new THREE.ShaderMaterial({
    uniforms: { uTime: U.uTime, uNight: U.uNight, uCam: { value: new THREE.Vector3() }, uScale: shared.uScale },
    vertexShader: `uniform float uTime, uScale; uniform vec3 uCam; varying float vA;
      void main() { vec3 p = position * 80.0; p += vec3(sin(uTime * 0.3 + position.y * 50.0), sin(uTime * 0.2 + position.x * 40.0) * 0.5, cos(uTime * 0.25 + position.z * 30.0)) * 4.0;
        p = uCam + mod(p - uCam + 80.0, 160.0) - 80.0;
        vec4 mv = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = min(uScale * 0.12 / -mv.z, 3.5); vA = smoothstep(120.0, 25.0, -mv.z) * smoothstep(2.0, 8.0, -mv.z); }`,
    fragmentShader: `uniform float uNight; varying float vA; void main() { vec2 d = gl_PointCoord - 0.5; float f = exp(-dot(d, d) * 14.0); gl_FragColor = vec4(vec3(1.0, 0.88, 0.62) * f * vA * 0.22 * (1.0 - uNight), 1.0); }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  {
    const n = phone ? 300 : 900, P = new Float32Array(n * 3);
    for (let i = 0; i < P.length; i++) P[i] = Math.random() * 2 - 1;
    motes.geometry.setAttribute("position", new THREE.BufferAttribute(P, 3));
  }
  motes.frustumCulled = false;
  group.add(motes);

  // Animals in the yards and on the open ground: hens pecking, sheep and pigs grazing, a few
  // horses tied up. Instanced; each wanders a small loop and bobs its head in the shader.
  {
    const kinds = [
      { n: phone ? 40 : 140, body: [0.32, 0.26, 0.22], head: [0.12, 0.12, 0.12], leg: 0.12, cols: [0xf0e8dc, 0xb07040, 0x3a2a20], roam: 2.0, speed: 1.6 },   // hens
      { n: phone ? 16 : 60, body: [1.1, 0.7, 0.6], head: [0.3, 0.3, 0.28], leg: 0.45, cols: [0xe8e0d0, 0xd8d0c0, 0x3a3430], roam: 4.5, speed: 0.25 },   // sheep
      { n: phone ? 8 : 30, body: [1.1, 0.6, 0.55], head: [0.32, 0.3, 0.3], leg: 0.3, cols: [0xd8a090, 0x8a6a5a, 0x3a3030], roam: 3.0, speed: 0.35 },   // pigs
      { n: phone ? 4 : 16, body: [2.0, 0.85, 0.6], head: [0.55, 0.35, 0.3], leg: 1.0, cols: [0x6a4a30, 0x3a2a20, 0xb89a78], roam: 0.6, speed: 0.15 },   // horses
    ];
    const spots = town.objects.filter((o) => o.rings && o.r && o.r < 25 && !o.edit?.del);
    const q = (() => { let a = 1234567; return () => ((a = (a * 16807) % 2147483647) / 2147483647); })();
    for (const k of kinds) {
      const parts = [];
      const b = new THREE.SphereGeometry(0.5, 8, 6); b.scale(k.body[0], k.body[1], k.body[2]); b.translate(0, k.leg + k.body[1] * 0.45, 0); parts.push(b);
      const h = new THREE.SphereGeometry(0.5, 6, 5); h.scale(...k.head); h.translate(k.body[0] * 0.5 + k.head[0] * 0.2, k.leg + k.body[1] * 0.75, 0);
      const hp = h.getAttribute("position"), head = new Float32Array(hp.count).fill(1); h.setAttribute("head", new THREE.BufferAttribute(head, 1)); parts.push(h);
      for (const [x, z] of [[-0.3, -0.25], [0.3, -0.25], [-0.3, 0.25], [0.3, 0.25]]) { const l = new THREE.CylinderGeometry(0.04 * (k.leg + 0.3), 0.03 * (k.leg + 0.3), k.leg, 4); l.translate(x * k.body[0], k.leg / 2, z * k.body[2]); parts.push(l); }
      for (const g of parts) { if (!g.getAttribute("head")) g.setAttribute("head", new THREE.BufferAttribute(new Float32Array(g.getAttribute("position").count), 1)); g.deleteAttribute("uv"); }
      const geo = mergeAll(parts);
      const mat = new THREE.MeshStandardMaterial({ roughness: 0.95 });
      mat.onBeforeCompile = (sh) => {
        sh.uniforms.uTime = U.uTime;
        sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nuniform float uTime; attribute float head; attribute vec4 roam;")
          .replace("#include <begin_vertex>", `#include <begin_vertex>
            float t = uTime * roam.w + roam.z * 6.28;
            float peck = head * max(0.0, sin(t * 3.0 + roam.z * 10.0)) * 0.6;
            transformed.y -= peck * (transformed.y - 0.0) * 0.3;
            transformed.x += peck * 0.08;`)
          .replace("#include <project_vertex>", `vec2 off = vec2(sin(t), cos(t * 0.7)) * roam.x;
            float ang = atan(cos(t) * roam.x, -sin(t * 0.7) * 0.7 * roam.x);
            float c = cos(ang), s = sin(ang);
            transformed.xz = mat2(c, -s, s, c) * transformed.xz;
            transformed.x += off.x; transformed.z += off.y;
            #include <project_vertex>`);
      };
      mat.customProgramCacheKey = () => "animal";
      const m = new THREE.InstancedMesh(geo, mat, k.n), roam = new Float32Array(k.n * 4), dummy = new THREE.Object3D(), col = new THREE.Color();
      let made = 0;
      for (let i = 0; i < k.n * 4 && made < k.n && spots.length; i++) {
        const o = spots[Math.floor(q() * spots.length)], a = q() * 6.283, d = (o.r || 5) + 3 + q() * 6;
        const x = o.x + Math.cos(a) * d, y = o.y + Math.sin(a) * d;
        if (town.inside && !town.inside(x, y, 6)) continue;
        if (town.objects.some((p) => p.rings && Math.hypot(p.x - x, p.y - y) < (p.r || 4) * 0.8)) continue;
        dummy.position.set(x, town.hAt(x, y), -y); dummy.rotation.set(0, q() * 6.28, 0); dummy.scale.setScalar(0.9 + q() * 0.2); dummy.updateMatrix();
        m.setMatrixAt(made, dummy.matrix); m.setColorAt(made, col.setHex(k.cols[Math.floor(q() * k.cols.length)]));
        roam.set([k.roam * (0.5 + q()), 0, q(), k.speed * (0.6 + q() * 0.8) / Math.max(0.5, k.roam)], made * 4);
        made++;
      }
      m.count = made;
      geo.setAttribute("roam", new THREE.InstancedBufferAttribute(roam, 4));
      m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
      if (made) group.add(m);
    }
  }

  // The townsfolk.
  const folk = buildFolk(town, { phone });
  group.add(folk.group);

  return {
    group, folk,
    /// After an edit: smoke and glows follow their houses, people their homes.
    refresh() { setSmoke(); setGlows(); folk.refresh(); },
    /// Everyone where they would be at this time and weather, at once.
    settle(sky) { folk.settle(sky); },
    frame(camera, heightPx, dt = 0.016, sky = null) {
      folk.frame(camera, dt, sky);
      shared.uScale.value = heightPx / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
      motes.material.uniforms.uCam.value.copy(camera.position);
    },
  };
}

function mergeAll(list) {
  const geos = list.map((g) => (g.index ? g.toNonIndexed() : g));
  const out = new THREE.BufferGeometry();
  for (const name of ["position", "normal", "head"]) {
    const size = geos[0].getAttribute(name).itemSize, total = geos.reduce((n, g) => n + g.getAttribute(name).count, 0), arr = new Float32Array(total * size);
    let o = 0; for (const g of geos) { arr.set(g.getAttribute(name).array, o); o += g.getAttribute(name).array.length; }
    out.setAttribute(name, new THREE.BufferAttribute(arr, size));
  }
  return out;
}
