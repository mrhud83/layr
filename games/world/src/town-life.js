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

  let fireSmoke = () => [];
  // Smoke: a column of puffs over every chimney, the forge darker.
  const smoke = new THREE.Points(new THREE.BufferGeometry(), new THREE.ShaderMaterial({
    uniforms: { ...shared, uColor: { value: new THREE.Color(0xb2aea8) } }, vertexShader: smokeVS, fragmentShader: smokeFS,
    transparent: true, depthWrite: false,
  }));
  smoke.frustumCulled = false;
  function setSmoke() {
    const list = town.smokeNow().filter((s, i) => s.dark || (i * 0.618) % 1 < 0.45).slice(0, phone ? 60 : 180).concat(fireSmoke().slice(0, phone ? 20 : 60)), per = phone ? 10 : 16, P = [], S = [], D = [];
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
      const b = new THREE.SphereGeometry(0.5, 7, 4); b.scale(k.body[0], k.body[1], k.body[2]); b.translate(0, k.leg + k.body[1] * 0.45, 0); parts.push(b);
      const h = new THREE.SphereGeometry(0.5, 5, 3); h.scale(...k.head); h.translate(k.body[0] * 0.5 + k.head[0] * 0.2, k.leg + k.body[1] * 0.75, 0);
      const hp = h.getAttribute("position"), head = new Float32Array(hp.count).fill(1); h.setAttribute("head", new THREE.BufferAttribute(head, 1)); parts.push(h);
      for (const [x, z] of [[-0.3, -0.25], [0.3, -0.25], [-0.3, 0.25], [0.3, 0.25]]) { const l = new THREE.CylinderGeometry(0.04 * (k.leg + 0.3), 0.03 * (k.leg + 0.3), k.leg, 3, 1, true); l.translate(x * k.body[0], k.leg / 2, z * k.body[2]); parts.push(l); }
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

  // Fire: cooking fires in the yards, braziers by the stalls and gates, the smiths' forges.
  // Tongues of flame and a pool of warm light that flicker by day and glow at night, sparks
  // carried up on the wind, and smoke (with the chimneys' above).
  const fireMat = new THREE.ShaderMaterial({
    uniforms: { ...shared }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec4 fx; uniform float uTime, uScale, uWind, uNight; uniform vec2 uWindDir; varying vec3 vC; varying float vA; varying float vK;
      void main() {
        float kind = fx.x, seed = fx.y, big = fx.z; vec3 p = position; float size; vK = kind;
        if (kind < 0.5) {            // a tongue of flame: up, thinning, yellow to red
          float t = fract(uTime * (1.4 + seed * 0.9) + seed * 7.0);
          p.y += t * 1.1 * big; p.xz += (vec2(fract(seed * 13.1), fract(seed * 7.7)) - 0.5) * 0.35 * big * (1.0 - t) + uWindDir * t * t * 0.25 * uWind;
          size = (0.7 - t * 0.45) * big; vC = mix(vec3(1.0, 0.78, 0.36), vec3(0.9, 0.25, 0.05), t); vA = (1.0 - t) * smoothstep(0.0, 0.15, t) * (0.55 + 0.45 * uNight);
        } else if (kind < 1.5) {     // a spark: quick, high, drifting
          float t = fract(uTime * (0.35 + seed * 0.3) + seed * 11.0);
          p.y += t * (2.0 + seed * 3.0) * big; p.xz += uWindDir * t * t * 0.9 * uWind + vec2(sin(seed * 50.0 + t * 5.0), cos(seed * 31.0 + t * 4.0)) * t * 0.9;
          size = 0.07; vC = vec3(1.0, 0.6, 0.2); vA = (1.0 - t) * step(0.4, fract(seed * 91.0 + uTime * 3.0)) * (0.6 + uNight);
        } else {                     // the light it throws on the ground round it
          float f = 0.85 + 0.15 * sin(uTime * 11.0 + seed * 20.0) * sin(uTime * 6.3 + seed * 9.0);
          size = 5.5 * big * f; vC = vec3(1.0, 0.55, 0.22) * f; vA = 0.07 + uNight * 0.5;
        }
        vec4 mv = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(uScale * size / -mv.z, 0.0, 160.0);
        if (kind > 0.5 && kind < 1.5) gl_PointSize = max(gl_PointSize, 1.5);
      }`,
    fragmentShader: `varying vec3 vC; varying float vA; varying float vK;
      void main() { vec2 d = gl_PointCoord - 0.5; float r = dot(d, d) * 4.0; if (r > 1.0) discard;
        float a = vK > 1.5 ? exp(-r * 3.5) : vK > 0.5 ? 1.0 - r : (1.0 - r) * (1.0 - r);
        gl_FragColor = vec4(vC * a * vA * (vK < 0.5 ? 1.6 : 1.0), 1.0); }`,
  });
  const fire = new THREE.Points(new THREE.BufferGeometry(), fireMat);
  fire.frustumCulled = false;
  const firesNow = () => {
    const out = [];
    for (const o of town.objects) {
      if (o.type !== "prop" || (o.kind !== "fire" && o.kind !== "brazier") || o.edit?.del) continue;
      const e = o.edit || {}, x = o.x + (e.dx || 0), y = o.y + (e.dy || 0), k = e.s ?? 1;
      out.push({ x, y, z: town.hAt(x, y) + (o.kind === "brazier" ? 1.08 : 0.12) * k, big: (o.kind === "brazier" ? 0.7 : 1.0) * k });
    }
    for (const g of town.glowsNow()) if (g.kind === "forge") out.push({ x: g.x, y: g.y, z: g.z - 0.4, big: 0.8, forge: true });
    return out;
  };
  function setFire() {
    const P = [], F = [], list = firesNow();
    for (const f of list) {
      for (let i = 0; i < (phone ? 6 : 10); i++) { P.push(f.x, f.z, -f.y); F.push(0, Math.random(), f.big, 0); }
      for (let i = 0; i < (phone ? 3 : 6); i++) { P.push(f.x, f.z, -f.y); F.push(1, Math.random(), f.big, 0); }
      P.push(f.x, f.z + 0.3, -f.y); F.push(2, Math.random(), f.big, 0);
    }
    fire.geometry.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
    fire.geometry.setAttribute("fx", new THREE.Float32BufferAttribute(F, 4));
    fire.visible = P.length > 0;
    return list;
  }
  let fires = setFire();
  group.add(fire);
  fireSmoke = () => fires.filter((f) => !f.forge).map((f) => ({ x: f.x, y: f.y, z: f.z - 0.2, fire: true }));
  setSmoke();

  // Mill wheels turning in the stream: one instanced draw for all of them.
  const wheelGeo = (() => {
    const parts = [];
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      const pad = new THREE.BoxGeometry(0.06, 0.55, 0.62); pad.translate(0, 2.35, 0); pad.rotateZ(a); parts.push(pad);
      const sp = new THREE.BoxGeometry(0.08, 2.4, 0.08); sp.translate(0, 1.2, 0.2); sp.rotateZ(a + 0.26); parts.push(sp);
      const sp2 = sp.clone(); sp2.translate(0, 0, -0.4); parts.push(sp2);
    }
    for (const z of [-0.3, 0.3]) { const rim = new THREE.TorusGeometry(2.1, 0.06, 4, 24); rim.translate(0, 0, z); parts.push(rim); }
    const g = new THREE.BufferGeometry(), all = parts.map((p) => p.toNonIndexed());
    for (const name of ["position", "normal"]) { const arr = new Float32Array(all.reduce((n, p) => n + p.getAttribute(name).array.length, 0)); let o = 0; for (const p of all) { arr.set(p.getAttribute(name).array, o); o += p.getAttribute(name).array.length; } g.setAttribute(name, new THREE.BufferAttribute(arr, 3)); }
    return g;
  })();
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x4a3828, roughness: 0.9 });
  wheelMat.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = U.uTime;
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nuniform float uTime;")
      .replace("#include <beginnormal_vertex>", "float wa = -uTime * 0.9; mat3 wr = mat3(cos(wa), sin(wa), 0.0, -sin(wa), cos(wa), 0.0, 0.0, 0.0, 1.0); vec3 objectNormal = wr * normal;")
      .replace("#include <begin_vertex>", "vec3 transformed = wr * position;");
  };
  wheelMat.customProgramCacheKey = () => "millwheel";
  let wheelMesh = null;
  function setWheels() {
    if (wheelMesh) { group.remove(wheelMesh); wheelMesh.dispose(); wheelMesh = null; }
    const list = town.wheelsNow ? town.wheelsNow() : [];
    if (!list.length) return;
    wheelMesh = new THREE.InstancedMesh(wheelGeo, wheelMat, list.length);
    const d = new THREE.Object3D();
    list.forEach((w, i) => { d.position.set(w.x, w.z, -w.y); d.rotation.set(0, w.ang, 0); d.scale.setScalar(w.R / 2.6); d.updateMatrix(); wheelMesh.setMatrixAt(i, d.matrix); });
    wheelMesh.castShadow = true; wheelMesh.receiveShadow = true; wheelMesh.computeBoundingSphere();
    group.add(wheelMesh);
  }
  setWheels();

  // The townsfolk.
  const folk = buildFolk(town, { phone });
  group.add(folk.group);

  return {
    group, folk,
    /// After an edit: smoke and glows follow their houses, people their homes.
    refresh() { fires = setFire(); setWheels(); setSmoke(); setGlows(); folk.refresh(); },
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
